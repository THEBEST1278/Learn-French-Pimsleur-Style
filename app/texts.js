// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [French, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["ouvert", "too-VEHR", "Open"],
    ["fermé aujourd'hui", "fehr-MAY oh-zhoor-DWEE", "Closed today"],
    ["sortie", "sor-TEE", "Exit"],
    ["toilettes", "twa-LET", "Toilet"],
    ["pharmacie", "far-ma-SEE", "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Claire introduces herself", kind: "An introduction", lines: [
    ["bonjour! je m'appelle Claire.", "bohn-ZHOOR! zhuh ma-PEL klehr.", "Hello! My name is Claire."],
    ["j'habite à Paris.", "zha-BEET a pa-REE.", "I live in Paris."],
    ["j'ai trente ans, et je suis professeure.", "zhay trahn TAHN, ay zhuh swee pro-feh-SUHR.", "I'm thirty, and I'm a teacher."],
    ["je suis mariée, et j'ai deux enfants.", "zhuh swee ma-RYAY, ay zhay duh zahn-FAHN.", "I'm married and I have two children."],
    ["j'aime la musique.", "zhem la mew-ZEEK.", "I like music."],
  ], questions: [
    ["How old is Claire?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["salut! pardon, je suis en retard.", "sa-LEW! par-DOHN, zhuh swee ahn ruh-TAR.", "Hi! Sorry, I'm late."],
    ["il pleut beaucoup.", "eel pluh boh-KOO.", "It's raining a lot."],
    ["je suis dans le bus.", "zhuh swee dahn luh bews.", "I'm on the bus."],
    ["je suis au café dans dix minutes.", "zhuh swee oh ka-FAY dahn dee mee-NEWT.", "I'll be at the café in ten minutes."],
    ["j'ai très faim! à plus tard!", "zhay treh fan! a plew tar!", "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["va au marché, s'il te plaît.", "va oh mar-SHAY, seel tuh PLEH.", "Please go to the market."],
    ["on a besoin de pain, de lait et d'œufs.", "ohn a buh-ZWAN duh pan, duh leh ay duh.", "We need bread, milk and eggs."],
    ["et un kilo de tomates.", "ay uhn kee-LOH duh to-MAT.", "And a kilo of tomatoes."],
    ["n'achète pas de poisson: c'est trop cher.", "na-SHET pa duh pwa-SOHN: say troh shehr.", "Don't buy fish: it's too expensive."],
    ["merci! à ce soir.", "mehr-SEE! a suh swar.", "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Lyon", kind: "A message", lines: [
    ["salut! je suis à Lyon maintenant.", "sa-LEW! zhuh swee a lyohn mant-NAHN.", "Hi! I'm in Lyon now."],
    ["c'est ma première fois ici, et c'est très beau.", "say ma pruh-MYEHR fwa ee-SEE, ay say treh boh.", "This is my first time here, and it's very beautiful."],
    ["hier, je suis allée au musée.", "yehr, zhuh swee za-LAY oh mew-ZAY.", "Yesterday I went to the museum."],
    ["la cuisine est très bonne, et ce n'est pas cher.", "la kwee-ZEEN eh treh bun, ay suh neh pa shehr.", "The food is very good, and it's not expensive."],
    ["demain il pleuvra, donc je reste à l'hôtel.", "duh-MAN eel pluh-VRA, dohnk zhuh rest a loh-TEL.", "Tomorrow it will rain, so I'm staying at the hotel."],
    ["tu me manques!", "tew muh mahnk!", "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["bonjour, mon cœur! comment ça va aujourd'hui?", "bohn-ZHOOR, mohn kuhr! ko-MAHN sa va oh-zhoor-DWEE?", "Hello, my dear! How are you today?"],
    ["ta mère dit que tu as de la fièvre.", "ta mehr dee kuh tew a duh la fyevr.", "Your mum says you have a fever."],
    ["bois du thé et dors beaucoup.", "bwa dew tay ay dor boh-KOO.", "Drink tea and sleep a lot."],
    ["ne va pas au travail demain.", "nuh va pa oh tra-VIE duh-MAN.", "Don't go to work tomorrow."],
    ["je prie pour toi.", "zhuh pree poor twa.", "I'm praying for you."],
    ["bon rétablissement! que Dieu te bénisse!", "bohn ray-ta-blees-MAHN! kuh dyuh tuh bay-NEES!", "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["un jour, Julie est allée au marché.", "uhn zhoor, zhew-LEE eh za-LAY oh mar-SHAY.", "One day Julie went to the market."],
    ["tout à coup, elle a dit: \"où est mon portefeuille?\"", "too a koo, el a dee: \"oo eh mohn port-FUHY?\"", "Suddenly she said: “Where is my wallet?”"],
    ["elle était très inquiète.", "el ay-TEH treh zan-KYET.", "She was very worried."],
    ["un homme a dit: \"c'est votre portefeuille?\"", "uhn om a dee: \"say votr port-FUHY?\"", "A man said: “Is this your wallet?”"],
    ["\"oui! merci!\" a dit Julie.", "\"wee! mehr-SEE!\" a dee zhew-LEE.", "“Yes! Thank you!” said Julie."],
    ["finalement, elle était contente. \"Dieu merci!\"", "fee-nal-MAHN, el ay-TEH kohn-TAHNT. \"dyuh mehr-SEE!\"", "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Julie go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
