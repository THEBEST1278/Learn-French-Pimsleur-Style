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
  // ----- B1 -----
  { key: "grandma-story", level: "B1", after: "used-to", voice: "female", title: "When I was a girl", kind: "A memory", lines: [
    ["quand j'étais petite, je vivais dans un tout petit village.", "kahn zhay-TEH puh-TEET, zhuh vee-VEH dahn zuhn too puh-TEE vee-LAZH.", "When I was a girl, I lived in a very small village."],
    ["il n'y avait pas d'électricité, et le soir, mon père nous racontait des histoires.", "eel nee a-VEH pa day-lek-tree-see-TAY, ay luh swar, mohn pehr noo ra-kohn-TEH day zees-TWAR.", "There was no electricity, and in the evening my father told us stories."],
    ["mes frères et moi, on marchait une heure pour aller à l'école.", "may frehr ay mwa, ohn mar-SHEH ewn UHR poor a-LAY a lay-KOL.", "My brothers and I walked an hour to get to school."],
    ["un jour, il a commencé à pleuvoir, et la rivière est montée très vite.", "uhn zhoor, ee la ko-mahn-SAY a pluh-VWAR, ay la ree-VYEHR eh mohn-TAY treh veet.", "One day it started to rain, and the river rose very fast."],
    ["on ne pouvait pas rentrer, et un homme nous a ramenés sur son cheval.", "ohn nuh poo-VEH pa rahn-TRAY, ay uh nom noo za ram-NAY sewr sohn shuh-VAL.", "We couldn't go home, and a man took us back on his horse."],
    ["aujourd'hui, il y a un pont, mais je me souviens encore de ce cheval.", "oh-zhoor-DWEE, eel ee a uhn pohn, meh zhuh muh soo-VYAN ahn-KOR duh suh shuh-VAL.", "Today there's a bridge, but I still remember that horse."],
  ], questions: [
    ["How did the children get to school?", "On foot", "By bus", "On horseback"],
    ["Why couldn't they go home?", "The river had risen", "It was dark", "The bridge had broken"],
    ["What is there today that wasn't there before?", "A bridge", "A school", "A river"],
  ] },
  { key: "apartment-ad", level: "B1", after: "renting", voice: "male", title: "Apartment for rent", kind: "An ad", lines: [
    ["appartement à louer dans le centre-ville, près du métro.", "a-par-tuh-MAHN a loo-AY dahn luh sahn-truh-VEEL, preh dew may-TROH.", "Apartment for rent downtown, near the metro."],
    ["deux chambres, une salle de bains, une cuisine avec frigo et cuisinière.", "duh shahnbr, ewn sal duh ban, ewn kwee-ZEEN a-VEK free-GOH ay kwee-zee-NYEHR.", "Two bedrooms, a bathroom, a kitchen with fridge and stove."],
    ["loyer: huit cents euros par mois, plus un mois de caution.", "lwa-YAY: wee sahn zuh-ROH par mwa, plews uhn mwa duh koh-SYOHN.", "Rent: eight hundred euros a month, plus one month's deposit."],
    ["l'eau est comprise. l'électricité et internet ne sont pas compris.", "loh eh kohn-PREEZ. lay-lek-tree-see-TAY ay an-tehr-NET nuh sohn pa kohn-PREE.", "Water is included. Electricity and internet aren't included."],
    ["les animaux ne sont pas acceptés.", "lay za-nee-MOH nuh sohn pa zak-sep-TAY.", "Pets aren't allowed."],
    ["pour visiter, appelez après dix-huit heures.", "poor vee-zee-TAY, a-PLAY a-PREH dee-ZWEET UHR.", "To see it, call after six in the evening."],
  ], questions: [
    ["You have a dog. Can you rent it?", "No, pets aren't allowed", "Yes", "Only with a bigger deposit"],
    ["What do you pay on top of the rent?", "Electricity and internet", "Water", "Nothing"],
    ["When should you call?", "After six in the evening", "Before six", "In the morning"],
  ] },
  { key: "shop-email", level: "B1", after: "complaints", voice: "female", title: "An email to a shop", kind: "An email", lines: [
    ["bonjour. il y a deux semaines, j'ai acheté une lampe dans votre magasin.", "bohn-ZHOOR. eel ee a duh suh-MEN, zhay ash-TAY ewn lahnp dahn votr ma-ga-ZAN.", "Hello. Two weeks ago I bought a lamp in your shop."],
    ["on m'a dit qu'elle arrivait dans trois jours, mais elle est arrivée hier.", "ohn ma dee kel a-ree-VEH dahn trwa zhoor, meh el eh ta-ree-VAY yehr.", "I was told it would arrive in three days, but it arrived yesterday."],
    ["en plus, elle est cassée, et ce n'est pas la couleur que j'ai commandée.", "ahn plews, el eh ka-SAY, ay suh neh pa la koo-LUHR kuh zhay ko-mahn-DAY.", "Besides, it's broken, and it isn't the color I ordered."],
    ["j'ai appelé deux fois, mais personne ne m'a aidée.", "zhay a-PLAY duh fwa, meh pehr-SON nuh ma eh-DAY.", "I called twice, but nobody helped me."],
    ["j'aimerais que vous me l'échangiez, ou que vous me remboursiez.", "zhem-REH kuh voo muh lay-shahn-ZHYAY, oo kuh voo muh rahn-boor-SYAY.", "I'd like you to exchange it, or to refund me."],
    ["merci de votre aide. Anne Martin", "mehr-SEE duh votr ed. an mar-TAN", "Thank you for your help. Anne Martin"],
  ], questions: [
    ["What did Anne buy?", "A lamp", "A table", "A telephone"],
    ["How many things are wrong with the lamp itself?", "Two: it's broken and it's the wrong color", "One: it's broken", "None: it only came late"],
    ["What does she want?", "A new one or her money back", "A discount", "A phone call"],
  ] },
  { key: "the-wallet", level: "B1", after: "work", voice: null, title: "The wallet", kind: "A story", lines: [
    ["Nicolas était dans le bus quand il a vu un portefeuille par terre.", "nee-koh-LA ay-TEH dahn luh bews kahn tee la vew uhn port-FUHY par tehr.", "Nicolas was on the bus when he saw a wallet on the floor."],
    ["il y avait beaucoup d'argent, et la photo d'une famille.", "eel ee a-VEH boh-KOO dar-ZHAHN, ay la foh-TOH dewn fa-MEEY.", "There was a lot of money, and the photo of a family."],
    ["un ami lui a dit: si j'étais toi, je ne dirais rien.", "uh na-MEE lwee a dee: see zhay-TEH twa, zhuh nuh dee-REH ryan.", "A friend told him: if I were you, I wouldn't say anything."],
    ["mais Nicolas a cherché l'adresse, et il est allé à la maison le soir même.", "meh nee-koh-LA a shehr-SHAY la-DRES, ay ee leh ta-LAY a la meh-ZOHN luh swar mem.", "But Nicolas looked for the address, and he went to the house that same evening."],
    ["une dame a ouvert. quand elle a vu le portefeuille, elle a pleuré.", "ewn dam a oo-VEHR. kahn tel a vew luh port-FUHY, el a pluh-RAY.", "A lady opened. When she saw the wallet, she cried."],
    ["c'était l'argent pour l'opération de son fils.", "say-TEH lar-ZHAHN poor lo-pay-ra-SYOHN duh sohn fees.", "It was the money for her son's operation."],
    ["elle lui a demandé comment le remercier. il a dit: avec un café.", "el lwee a duh-mahn-DAY ko-MAHN luh ruh-mehr-SYAY. ee la dee: a-VEK uhn ka-FAY.", "She asked him how to thank him. He said: with a coffee."],
  ], questions: [
    ["Where did Nicolas find the wallet?", "On a bus", "In a café", "At the lady's house"],
    ["What did his friend think he should do?", "Say nothing", "Go to the police", "Look for the address"],
    ["What was the money for?", "A son's operation", "A trip", "The rent"],
    ["What did Nicolas ask for?", "A coffee", "Money", "Nothing"],
  ] },
  { key: "friend-letter", level: "B1", after: "share-faith", voice: "female", title: "News from a friend", kind: "A letter", lines: [
    ["chère Sarah, j'espère que tu vas bien, et ta famille aussi.", "shehr sa-RA, zhes-PEHR kuh tew va byan, ay ta fa-MEEY oh-SEE.", "Dear Sarah, I hope you're well, and your family too."],
    ["ma mère est sortie de l'hôpital, Dieu merci.", "ma mehr eh sor-TEE duh lo-pee-TAL, dyuh mehr-SEE.", "My mother has come out of the hospital, thank God."],
    ["quand elle était malade, j'avais très peur, et je ne pouvais pas dormir.", "kahn tel ay-TEH ma-LAD, zha-VEH treh puhr, ay zhuh nuh poo-VEH pa dor-MEER.", "When she was sick, I was very afraid, and I couldn't sleep."],
    ["un soir, j'ai lu un verset: n'aie pas peur, car je suis avec toi.", "uhn swar, zhay lew uhn vehr-SEH: nay pa puhr, kar zhuh swee a-VEK twa.", "One evening I read a verse: do not be afraid, for I am with you."],
    ["depuis ce jour, je me sens en paix. je sais que tu as prié pour nous.", "duh-PWEE suh zhoor, zhuh muh sahn zahn peh. zhuh seh kuh tew a pree-YAY poor noo.", "Since that day I've felt at peace. I know you prayed for us."],
    ["j'aimerais que tu viennes à Noël. tu nous manques!", "zhem-REH kuh tew vyen a no-EL. tew noo mahnk!", "I wish you could come at Christmas. We miss you!"],
  ], questions: [
    ["How is the mother now?", "Out of the hospital", "Still in the hospital", "Visiting Sarah"],
    ["What helped the friend find peace?", "A verse she read", "A medicine", "A phone call"],
    ["What is she hoping for?", "That Sarah comes at Christmas", "That Sarah writes more", "That she can travel"],
  ] },
];
