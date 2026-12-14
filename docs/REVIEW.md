# Checking the French: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a French speaker actually say it this way?** The course teaches everyday spoken French, not
   textbook French. If people would say it differently, change it.
2. **Gender forms.** Some phrases have a male and a female version, written like `{fatigué|fatiguée}`
   (the speaker) or `{>content|contente}` (the person spoken to). Please check both.
3. **The pronunciation guide.** It is written for English speakers, the last syllable in capitals:
   *mehr-SEE*, *bohn-ZHOOR*. Does it give a fair idea of the sound? Are the liaisons right?
4. **The English meaning** and the short notes the narrator reads.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*tu* / *tout*).
- **Word patterns** in [app/etymology.js](../app/etymology.js): English and French words that match.
- **Songs** in [app/songs.js](../app/songs.js): traditional lyrics, and their translations.

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `little-french` | *je parle un peu français*: or *un peu le français*? |
| `bigger-size` | *vous avez la taille au-dessus?*: what people ask in a shop? |
| `validate` | *il faut composter le billet?*: still asked, now that most tickets are electronic? |
| `wifi` | *c'est quoi, le code wifi?*: natural, or *le mot de passe*? |
| `im-full` | *je n'ai plus faim*: the best way to say I'm full? |
| `meh` | *bof*: fine to teach beginners? |
| `apero` | *on prend l'apéro?*: natural as an invitation? |
| `ac-broken` | *la clim ne marche pas*: natural? |
| Pronunciation | The guide writes *un* as *uhn* and *in* as *an*, and il y a as *eel ee a*. Good defaults? |
