# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday French:** standard French as people say it today, in everyday situations (*on* for we,
  *ça marche*, *bof*, *l'apéro*). Use *tu* with friends and *vous* (*s'il vous plaît*, *vous pouvez
  m'aider?*) with strangers.
- **Lowercase:** write the French in lowercase except names (Paris, Dieu, Noël), so a tapped word
  always finds its meaning in `app/lexicon.js`. Keep apostrophes and hyphens: *c'est*, *aujourd'hui*,
  *qu'est-ce* and *parlez-vous* are one word each, and the voices say them as one.
- **Pronunciation guide:** one guide word for each French word, syllables split by hyphens, the last
  syllable of a longer word in capitals: *mehr-SEE*. ou = oo, u = ew, e/eu = uh, é = ay, è/ai = eh,
  oi = wa, au/eau = oh, ch = sh, j = zh, gn = ny; nasals ahn, ohn, an, uhn; silent letters left out; a
  liaison consonant starts the next guide word (*voo za-VAY*).
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener, in the French and in the guide (see `app/course.js`). When the two sound the same, the
  guide has the same word twice: `{fa-tee-GAY|fa-tee-GAY}`.
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
