# Dutch Route: The Night Court

Earn ten seals in a city of vampires and dark magic while practising for the Dutch civic integration exam at A2. Instructions and chapter briefings are in English. Exercise texts, answer choices, audio and model answers are in Dutch.

## Play

Open [Dutch Route on GitHub Pages](https://djrozzo-glitch.github.io/inburgeringsexamen/), or open `index.html` from a downloaded copy. The site is static and has no build step, backend, account or API keys. For microphone recording, serve the site over HTTPS or localhost. To test locally, run `python3 -m http.server 8000` in this directory and open `http://localhost:8000/`.

- 10 story chapters with 88 original tasks across reading, listening, writing, speaking and Knowledge of Dutch Society (KNM).
- The Blood Moon Trial has 20 separate mock exam tasks. Take it with a 25-minute timer or without one.
- 20 prerecorded synthetic Dutch audio clips. Practice clips have slow playback and transcripts.
- Optional speaking recording and playback, plus model answers and self-checks for writing and speaking.
- XP for improving your level best, a daily study streak, progress, resumable drafts and a review queue in the Grimoire of Mistakes.
- An exam guide with formats, the eight official KNM themes, booking, fees, waiting times, route-specific modules and links to IND and DUO.

Browser storage holds game progress and draft written answers. Speaking recordings stay in memory for playback during the current task. Clear the site's browser data to reset your progress.

## Exam sources

- [IND · Civic integration for naturalisation](https://ind.nl/en/dutch-citizenship/civic-integration-for-naturalisation)
- [IND · Becoming a Dutch national through naturalisation](https://ind.nl/en/dutch-citizenship/becoming-a-dutch-national-through-naturalisation)
- [DUO · Official A2 practice exams](https://www.inburgeren.nl/en/taking-the-integration-exam/practicing.jsp)
- [DUO · Which exams to take](https://www.inburgeren.nl/en/taking-the-integration-exam/)
- [Dutch Government Gazette · KNM syllabus](https://zoek.officielebekendmakingen.nl/stcrt-2024-15802.html)

The exercises are independently authored. The mock is a shorter mixed practice round and its score uses the game's criteria. Use DUO's official practice exams for the actual formats and IND or DUO for individual requirements. The guide's official sources were checked on 30 November 2026.

## GitHub Pages

The repository root is ready to publish with **Settings → Pages → Deploy from a branch → main → / (root)**. The `.nojekyll` file allows GitHub Pages to serve the files directly.

## Artwork and audio

`assets/night-canal.jpg` was made with the built-in ImageGen tool. The listening clips were synthesised with [Piper](https://github.com/OHF-Voice/piper1-gpl) using the [Dutch MLS medium voice model](https://huggingface.co/rhasspy/piper-voices/blob/main/nl/nl_NL/mls/medium/MODEL_CARD). The [Multilingual LibriSpeech dataset](https://www.openslr.org/94/) by Vineel Pratap and colleagues is licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Dutch Route uses newly synthesised speech from original scripts, encoded as MP3.

<details>
<summary>Night Court illustration prompt</summary>

Landscape 3:2 game website hero illustration, sophisticated hand-painted Gothic realism with light grain, Dutch dark fantasy. An old Amsterdam canal at midnight beneath a pale copper lunar eclipse. Narrow authentic Dutch gabled canal houses on the far bank, soft amber candlelight in a few leaded-glass windows, dark rippling water, a low old stone arched bridge. A small distant elegant caped vampire with their back to us waits beneath a lantern on the right embankment, only a silhouette. Subtle dark magic in faint concentric occult geometry around the moon, restrained, inspired by antique astronomical engravings. Palette blackened aubergine and blue-black charcoal, muted burgundy, copper and pale champagne highlights. Visual emphasis on the right two thirds. Quiet very dark fog at the left edge for blending into a black-plum site background. Strong readable shapes at lower resolutions, dark moody candlelight, finely composed atmospheric depth. Full bleed, no text, no typography, no watermark, no frame, no collage, no gore.

</details>
