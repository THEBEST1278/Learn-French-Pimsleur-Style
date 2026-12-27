# Learn French by Ear

*Apprendre le français à l'oreille*

A free, audio-first course in **French** for English speakers. It works like Pimsleur and
Anki combined: **you learn by listening and speaking, with no reading required at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for French.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes on how the French say the letters.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (French → English, trains the ear) and *How do you say…?* (English →
  French, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Lucas and Camille
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from its
  end, saying the line before you hear it, lines coming back at growing intervals, and the conversation
  again at the end.
- **Letters** teaches how the French say the alphabet you already know
  ([app/letters.js](app/letters.js)): the vowels and their accents (*é*, *è*), the vowel teams (*ou*,
  *oi*, *au*, *eu*, *ai*), the nasal vowels (*an*, *on*, *in*, *un*), and the spellings that sound
  different from English (*ch*, *j*, *gn*, *qu*, *ç*, the silent *h*, the French *r*). **Read** shows
  phrases you already know by ear, written, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: who a phrase is said to, sound
  pairs (*tu* / *tout*, *le* / *les*, *vin* / *vent*), and new sentences made only of words you know.
- **Patterns** (Words › Patterns): French and English share thousands of words. English *-ty* is
  *-té*, *-ly* is *-ment*, *-ous* is *-eux*, and a hat on a vowel often hides an English *s*
  (*forêt*, forest; *hôpital*, hospital): learn the pattern and guess the word.
- **Songs:** traditional French songs, taught line by line: *Frère Jacques*, *Au clair de la lune*,
  *Sur le pont d'Avignon*, *Il est né le divin enfant* and Psalm 23.
- **Follow along:** while French plays, the text and its pronunciation guide are shown with the word
  being spoken lit up. Tap a word to hear it on its own and see what it means.

### The pronunciation guide

Each French word has a guide written for English speakers. French puts a light stress on the end of
a word, so the last syllable is in capitals: *merci* is *mehr-SEE*, *bonjour* is *bohn-ZHOOR*. *ou* is
*oo*, *u* is *ew* (say ee with rounded lips), *e* and *eu* are *uh*, *é* is *ay*, *è* and *ai* are *eh*,
*oi* is *wa*, *au* and *eau* are *oh*, *ch* is *sh*, *j* is *zh*, *gn* is *ny*. The nasal vowels are
*ahn* (an, en), *ohn* (on), *an* (in, ain) and *uhn* (un): the *n* is not said. Silent letters are left
out, and when a silent consonant comes back before a vowel (liaison), it starts the next word:
*vous avez* is *voo za-VAY*.

### Him or her

Some French words change with who is speaking and who is being spoken to. "I'm happy" is *je suis
content* from a man and *je suis contente* from a woman. "Are you happy?" is *tu es content?* to a man
and *tu es contente?* to a woman. Often only the spelling changes (*fatigué*, *fatiguée*: tired) and
the two sound the same. The app asks two things and fills in every phrase to match:

- **I speak as** a man or a woman: your own forms.
- **I'm talking to** a man or a woman: the listener's forms. The question says which it wants:
  *are you happy? (to a woman)*.

In a Talk lesson, each person speaks in their own forms and talks to the other.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings).

## Status

- **Phases 0 and 1:** the engine works for French: computer voices (Microsoft's Henri and Denise, from
  France, called Lucas and Camille in the app), follow-along text with the pronunciation guide, both
  gender settings, native speaker audio.
- **Phase 2:** A1, Units 1 to 28 (greetings, numbers and euros, the café, food, shopping, directions,
  trains and the metro, the airport, the hotel, family, free time and l'apéro, days and time, weather,
  feelings, health, the phone, holidays from the fourteenth of July to la galette des rois, faith,
  reactions, around town, problems, opinions), each with a Talk conversation.
- **Phase 3:** spelling and sounds (Letters), Sounds flashcards and a list of every sound (the spelling
  that makes it, like the ou in vous, stands out in each word and lights up while it is said), Read, a
  printable chart.
- **Phase 4:** Listen drills (to him or to her, 12 sound pairs, new sentences in 21 sets) and 12 word
  patterns.
- **Phase 5:** A2, Units 29 to 38 (past and future, want to / have to / can, a day's routine, verb
  patterns, but / because / if, already / never, telling a story), the How to use guide and Today card,
  five songs, and sync between devices.
- **Phase 6:** B1, Units 39 to 50 (how things used to be, what was going on, what had already happened,
  wishes and the subjunctive, opinions, what if, renting a place, work, complaints, the doctor, saying
  what others said, sharing your faith): 144 phrases, 12 longer conversations, 60 new sentences and 5
  longer texts to read. No native speaker has read this level yet.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about French the engine needs: codes, voices, gender forms
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          spelling and sounds, for the Letters tab
app/tones.js            the sound pairs for Listen › Tricky sounds (French has no tones)
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories, and the word patterns (Words › Patterns)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
{ id: 'want-coffee', en: "I'd like a coffee", th: 'je voudrais un café', rom: 'zhuh voo-dreh zuhn ka-FAY' },
```

`{male|female}` is the speaker's form, `{>to a man|to a woman}` the listener's. Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: pronunciation guide, gender marks, missing meanings
python tools/generate_audio.py      # computer voices for every new phrase and form
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
